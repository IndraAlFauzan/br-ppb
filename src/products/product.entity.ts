import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id!: string;

  @Column({ type: 'varchar', length: 255 })
  name!: string;

  @Column({ type: 'int' })
  price!: number;

  @Column({ type: 'timestamp', nullable: true, default: null })
  created_at!: Date | null;

  @Column({ type: 'timestamp', nullable: true, default: null })
  updated_at!: Date | null;
}
