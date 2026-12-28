import * as migration_20261228_220322_initial from './20261228_220322_initial';

export const migrations = [
  {
    up: migration_20261228_220322_initial.up,
    down: migration_20261228_220322_initial.down,
    name: '20261228_220322_initial'
  },
];
