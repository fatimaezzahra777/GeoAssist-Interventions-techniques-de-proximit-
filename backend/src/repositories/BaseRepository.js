export class BaseRepository{
    constructor(model) {
        this.model = model;
    }
    create(data){
        return this.model.create(data);
    }

    findById(id) {
        return this.model.findById(id);
    }

    updateById(id, data) {
        return this.model.findByIdAndUpdate(id, data, { new: true, runValidators: true });
    }
}
