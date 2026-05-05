import * as os from 'os';

export function makeOutputPath(file: string = 'vscode-extentions-info.txt'){
  return `${os.homedir()}/${file}`;
}