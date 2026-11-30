import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class InitialSchema1760000000000 implements MigrationInterface {
  async up(queryRunner: QueryRunner): Promise<void> {
    const productsTableExists = await queryRunner.hasTable('products');

    if (productsTableExists) {
      return;
    }

    const productsTable = new Table({
      name: 'products',
      engine: 'InnoDB',
      columns: [
        {
          name: 'id',
          type: 'bigint',
          unsigned: true,
          isPrimary: true,
          isGenerated: true,
          generationStrategy: 'increment',
        },
        { name: 'name', type: 'varchar', length: '255' },
        { name: 'price', type: 'int' },
        {
          name: 'created_at',
          type: 'timestamp',
          isNullable: true,
          default: 'NULL',
        },
        {
          name: 'updated_at',
          type: 'timestamp',
          isNullable: true,
          default: 'NULL',
        },
      ],
    });

    await queryRunner.createTable(productsTable, true);
  }

  async down(): Promise<void> {
    throw new Error(
      'This migration cannot be reverted automatically. Restore a database backup if needed.',
    );
  }
}
