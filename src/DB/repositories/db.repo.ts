import { ProjectionType, UpdateQuery,HydratedDocument, Model, RootFilterQuery, QueryOptions } from "mongoose";
import { UpdateResult, DeleteResult } from "mongoose";

export class DBRepo<TDocument> {

constructor(protected readonly model:Model<TDocument>){}

async paginate(
 { 
  filter,
  query,
  projection,
  options
}:
{
  filter: RootFilterQuery<TDocument>,
  query: { page: number, limit: number },
  projection?: ProjectionType<TDocument>,
  options?: QueryOptions<TDocument>
})
{
  let { page, limit } = query
  if (page < 1 || page == 0) page = 1
  if (limit < 1) limit = 1
  const skip = (page - 1) * limit

  const finalOptions = {
    ...(options || {}),
    skip,
    limit
  }

  const countDoc = await this.model.countDocuments({ deletedAt: { $exists: false } })
  const totalPages = Math.ceil(countDoc / limit)
  const result = await this.model.find(filter, projection, finalOptions)
  return { result, currentPage: page, countDoc, totalPages }
}

async create(data:Partial<TDocument>):Promise<HydratedDocument<TDocument>>{
return this.model.create(data)}

async find({filter}: {filter: RootFilterQuery<TDocument>}):Promise<HydratedDocument<TDocument>[]>{
    return this.model.find(filter)
}

async findOne({
    filter,
    projection,
    options}:
    {
    filter:RootFilterQuery<TDocument>,
     projection?:ProjectionType<TDocument>,
     options?:QueryOptions<TDocument>})
     :Promise<HydratedDocument<TDocument> | null>{

    return await this.model.findOne(filter,projection,options)
}

async updateOne(filter:RootFilterQuery<TDocument>,update:UpdateQuery<TDocument>):Promise<UpdateResult>{
    return await this.model.updateOne(filter,update)
}
async findOneAndUpdate(
    filter: RootFilterQuery<TDocument>,
    update: UpdateQuery<TDocument>
): Promise<HydratedDocument<TDocument> | null> {
    return await this.model.findOneAndUpdate(filter, update, { new: true });
}
async deleteOne(filter:RootFilterQuery<TDocument>):Promise<DeleteResult>{
    return await this.model.deleteOne(filter)
}

async findOneAndDelete(filter:RootFilterQuery<TDocument>):Promise<HydratedDocument<TDocument> | null>{
    return await this.model.findOneAndDelete(filter)
}
   }