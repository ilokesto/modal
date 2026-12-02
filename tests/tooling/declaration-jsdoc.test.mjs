import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import ts from 'typescript';

function checkDeclarationDocs(text) {
  const file = ts.createSourceFile('index.d.ts', text, ts.ScriptTarget.Latest, true);
  assert.equal(file.parseDiagnostics.length, 0, 'Invalid declaration syntax.');
  const exported = new Set(file.statements.filter(ts.isExportDeclaration)
    .flatMap(statement => statement.exportClause && ts.isNamedExports(statement.exportClause)
      ? statement.exportClause.elements.filter(element => !element.isTypeOnly)
        .map(element => (element.propertyName ?? element.name).text)
      : []));
  const targets = [];
  for (const statement of file.statements) {
    if (ts.isFunctionDeclaration(statement) && exported.has(statement.name?.text)) {
      targets.push({ node: statement, name: statement.name.text });
    }
    if (ts.isVariableStatement(statement)) {
      for (const declaration of statement.declarationList.declarations) {
        if (exported.has(declaration.name.getText(file)) && declaration.type && ts.isTypeLiteralNode(declaration.type)) {
          targets.push(...declaration.type.members.filter(member =>
            ts.isMethodSignature(member) || (ts.isPropertySignature(member) && member.type && ts.isFunctionTypeNode(member.type)))
            .map(node => ({ node, name: `${declaration.name.getText(file)}.${node.name.getText(file)}` })));
        }
      }
    }
  }

  assert.ok(targets.length > 0, 'The declaration audit must discover public callables.');
  for (const { name, node } of targets) {
    const tags = ts.getJSDocTags(node).map(tag => tag.tagName.text);
    assert.ok(tags.includes('description'), `${name} lost @description in the declaration build.`);
    assert.ok(tags.includes('example'), `${name} lost @example in the declaration build.`);
  }
  return new Set(targets.map(target => target.name));
}

test('declaration build: public callables and facade methods -> retain machine-readable JSDoc tags', async () => {
  const text = await readFile(new URL('../../dist/index.d.ts', import.meta.url), 'utf8');

  const discovered = checkDeclarationDocs(text);

  for (const name of [
    'ModalProvider', 'useModal', 'modal.open', 'modal.display', 'modal.close',
    'modal.closeAll', 'modal.reject', 'modal.remove', 'modal.clear',
  ]) {
    assert.ok(discovered.has(name), `Missing runtime declaration: ${name}`);
  }
});

test('declaration build: a facade method missing only its example -> identifies the declaration', () => {
  const source = `
declare function useModal(): void;
declare const modal: {
  /**
   * @description Closes a modal.
   * @example modal.close('confirm')
   */
  close: (id: string) => void;
};
export { modal };
`;
  assert.deepEqual(checkDeclarationDocs(source), new Set(['modal.close']));

  const missingExample = source.replace("   * @example modal.close('confirm')\n", '');

  assert.throws(() => checkDeclarationDocs(missingExample), /modal\.close lost @example/);
});
