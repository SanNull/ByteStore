#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/20e5ff8cf8fead4cfbec9945e9c916108d9b3783e0f6112a89118d8eb01854f3/contract';
import startContract from '../../snapshots/20e5ff8cf8fead4cfbec9945e9c916108d9b3783e0f6112a89118d8eb01854f3/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/52013a94d8fcd6987b9781958b1c8125fb034178f8a30da0875fd079c28f9d21/contract';
import endContract from '../../snapshots/52013a94d8fcd6987b9781958b1c8125fb034178f8a30da0875fd079c28f9d21/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropDefault({ schema: 'public', table: 'Conta', column: 'id' }),
      this.alterColumnType({
        schema: 'public',
        table: 'Conta',
        column: 'id',
        type: 'text',
        operationClass: 'widening',
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
