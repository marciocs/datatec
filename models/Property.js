const mongosse = require('../db/conn')
const { Schema } = mongoose

const Property = mongosse.model(
    'Property',
    new Schema({
        id_property:{
            type: String,
            required: true
        },
        street: {
            type: String,
            required: true
        }, 
        preposition:{
            type: String,
            required: true
        },
        denomination: {
            type: String
        },
        district:{
            type: String
        },
        user:Object,
    },
    {timestamps: true},
    ),
)

module.exports = User