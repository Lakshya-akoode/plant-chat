const mongoose = require('mongoose')

const substanceAndSocialHabitsLogSchema = mongoose.Schema(
    {
        userId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            require:true
        },
        
    }
)