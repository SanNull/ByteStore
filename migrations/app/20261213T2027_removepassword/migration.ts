#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/20e5ff8cf8fead4cfbec9945e9c916108d9b3783e0f6112a89118d8eb01854f3/contract';
import endContract from '../../snapshots/20e5ff8cf8fead4cfbec9945e9c916108d9b3783e0f6112a89118d8eb01854f3/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/adb9dd28c36353a241aafce06526896ee911e2239400bcf77659fd6701f89bcb/contract';
import startContract from '../../snapshots/adb9dd28c36353a241aafce06526896ee911e2239400bcf77659fd6701f89bcb/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [this.dropColumn({ schema: 'public', table: 'Usuario', column: 'senha' })];
  }
}

MigrationCLI.run(import.meta.url, M);
