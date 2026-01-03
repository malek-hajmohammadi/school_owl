import {Component, useState} from "@odoo/owl";
import {registry} from "@web/core/registry"


export class Grade2Widget extends Component {
    setup() {

        const value = this.props.record.data[this.props.name]
        this.state = useState({
            grade: value ?? 0,
            error: null
        });

        console.log(this.props.record);
        console.log("============================");
        console.log(this.props.record.data);

    }

    increase() {

        this._save(this.state.grade + 1);
    }

    decrease() {

        this._save(this.state.grade - 1);
    }

    _save(value) {
        const error = this._validate(value)
        if (error) {
            this.state.error = error;
        } else {
            this.state.grade = value;
            this.state.error = null;
            this.props.record.update({
                [this.props.name]: this.state.grade,
            })

        }


    }

    get gradeColor() {
        return this.state.grade >= 10 ? "green" : "red"
    }

    _validate(value) {
        if (value < 0 || value > 20) {
            return ("معدل می بایست بین 0 تا 20 باشد");
        }
        return null
    }
}

Grade2Widget.template = "grade_2_widget";
registry.category("fields").add("grade_2_widget", {
    component: Grade2Widget,
});
