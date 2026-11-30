import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { databaseOptions } from './typeorm.config';

const dataSource = new DataSource(databaseOptions());

export default dataSource;
