import * as migration_20261216_153841_initial from './20261216_153841_initial';

export const migrations = [
  {
    up: migration_20261216_153841_initial.up,
    down: migration_20261216_153841_initial.down,
    name: '20261216_153841_initial'
  },
];
