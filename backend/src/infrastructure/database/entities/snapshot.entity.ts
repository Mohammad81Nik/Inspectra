import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export interface IHostInstance {
  id?: string;
  tag: string;
  text?: string;
  attributes?: Record<string, string>;
  children?: IHostInstance[];
}

@Entity()
export class Snapshot {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'json',
  })
  hostInstance: IHostInstance;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
