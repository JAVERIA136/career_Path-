// Career.js : the Mongoose model. A schema describes the shape of one document in the careers collection.
// Skills are EMBEDDED as an array of text inside each career (MongoDB style), so no join table is needed.
const mongoose = require("mongoose");

const careerSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: [true, "slug is required"],
      unique: true,                  // no two careers with the same slug
      lowercase: true,
      trim: true,
      minlength: 2,
      maxlength: 50,
      match: [/^[a-z0-9-]+$/, "slug may contain only lowercase letters, numbers and hyphens"]
    },
    name:        { type: String, required: [true, "name is required"], trim: true, minlength: 2, maxlength: 100 },
    project:     { type: String, required: [true, "project is required"], trim: true, minlength: 2, maxlength: 150 },
    degreeField: { type: String, required: [true, "degreeField is required"], trim: true, minlength: 2, maxlength: 150 },
    cert:        { type: String, required: [true, "cert is required"], trim: true, minlength: 2, maxlength: 200 },
    roadmapUrl: {                    // optional link to an external roadmap (we link out, we do not copy content)
      type: String,
      trim: true,
      default: "",
      match: [/^(https:\/\/\S+)?$/, "roadmapUrl must start with https://"]
    },
    skills: {
      type: [{ type: String, trim: true, minlength: 1, maxlength: 80 }],   // ordered: first = learn first
      default: [],
      validate: {
        validator: list => new Set(list).size === list.length,
        message: "skills must not contain duplicates"
      }
    }
  },
  {
    timestamps: true,                // adds createdAt and updatedAt automatically
    toJSON: {
      virtuals: true,                // include virtual fields such as skillCount
      versionKey: false,             // hide __v
      transform(doc, ret) {          // send id instead of _id
        ret.id = ret._id.toString();
        delete ret._id;
      }
    }
  }
);

// A virtual field is calculated on the fly and is not stored in the database.
careerSchema.virtual("skillCount").get(function () {
  return this.skills.length;
});

module.exports = mongoose.model("Career", careerSchema);
