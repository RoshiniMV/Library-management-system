

module.exports ={
  findOne:async(Model,filter,options,next)=>{
    try {
      if (options && Object.keys(options).length>0) {
        if (options.populate){
          return await Model.findOne(filter).populate(options.populate);
        }
      }
      return await Model.findOne(filter);
    } catch (e){
      console.error(e.toString());
      next(e);
    }
  },

  findAll:async(Model,filter={},options={},next)=>{
    try {
      if (options && Object.keys(options).length>0) {
        if(options.populate){
          console.log("populate");
          return await Model.find(filter).populate(options.populate);
        }
      }
      return await Model.find(filter);
    } catch (e) {
      console.error(e.toString());
      next(e);
    }
  },

  create:async (Model,body,next)=>{
    try{
      return await Model.create(body);
    } catch (e) {
      console.error(e.toString());
      next(e);
    }
  },
  delete:async (Model,filter,next)=>{
    try {
      return await Model.deleteOne(filter);
    } catch (e){
      console.error(e.toString());
      next(e);
    }
  },
  update:async (Model,body,filter,next)=>{
    try {
      return await Model.findOneAndUpdate(filter, body,{new:true});
    } catch(e){
      console.error(e.toString());
      next(e);
    }
  }
};
