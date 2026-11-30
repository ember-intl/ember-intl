import { convertFixtureToJson } from '@codemod-utils/tests';

const inputProject = convertFixtureToJson('my-v2-app-with-custom-dependencies/input');
const outputProject = convertFixtureToJson('my-v2-app-with-custom-dependencies/output');

export { inputProject, outputProject };
