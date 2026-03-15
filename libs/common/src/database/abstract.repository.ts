import { _QueryFilter, Model, Types, UpdateQuery } from "mongoose";
import { AbstractDocument } from "./abstract.schema";
import { Logger, NotFoundException } from "@nestjs/common";

export abstract class AbstractRepository<T extends AbstractDocument> {
    protected abstract readonly logger: Logger
    constructor(protected model: Model<T>) { }

    async create(doc: Omit<T, '_id'>): Promise<T> {
        const createdDoc = new this.model({
            ...doc,
            _id: new Types.ObjectId()
        })
        return (await createdDoc.save()).toJSON() as unknown as T;
    }
    async findOne(filterQuery: _QueryFilter<T>): Promise<T> {
        const document = await this.model.findOne(filterQuery).lean<T>(true)
        if (!document) {
            this.logger.warn('Document was not found with filterQuery', filterQuery)
            throw new NotFoundException('Document was not found')
        }
        return document
    }
    async findOneAndUpdate(filterQuery: _QueryFilter<T>, updateQuery: UpdateQuery<T>): Promise<T> {
        const document = await this.model.findOneAndUpdate(filterQuery, updateQuery, { new: true }).lean<T>(true)
        if (!document) {
            this.logger.warn('Document was not found with filterQuery', filterQuery)
            throw new NotFoundException('Document was not found')
        }
        return document
    }
    async find(filterQuery: _QueryFilter<T>): Promise<T[]> {
        const documents = await this.model.find(filterQuery).lean<T[]>(true)
        if (!documents) {
            this.logger.warn('Document was not found with filterQuery', filterQuery)
            throw new NotFoundException('Document was not found')
        }
        return documents
    }
    async findOneAndDelete(filterQuery: _QueryFilter<T>): Promise<T> {
        const document = await this.model.findByIdAndDelete(filterQuery).lean<T>(true)
        if (!document) {
            this.logger.warn('Document was not found with filterQuery', filterQuery)
            throw new NotFoundException('Document was not found')
        }
        return document
    }

}