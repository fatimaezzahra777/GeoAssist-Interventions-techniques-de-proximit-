export const geoPointDefinition = {
    type: {
        type: String,
        enum: ["Point"],
        required: true,
        default: "Point"
    },
    coordinates: {
        type: [Number],
        required: true,
        validate: {
            validator: (c) =>
                Array.isArray(c) && c.length === 2 && 
                c[0] >= -180 && c[0] <= 180 &&
                c[1] >= -90 && c[1] <= 90,
                message: "coordinates doit étre valides",
        }
    }
}