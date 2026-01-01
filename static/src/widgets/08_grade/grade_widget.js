import { Component, useState } from "@odoo/owl";
import {registry} from "@web/core/registry"



export class GradeWidget extends Component {
    setup() {

        const value = this.props.record.data[this.props.name]
        this.state = useState({
            grade: value ?? 0
        });

        console.log(this.props.record);
        console.log("============================");
        console.log(this.props.record.data);

    }

    increase(){
        this.state.grade +=0.5;
        this._save();
    }

    decrease(){
        this.state.grade -=0.5;
        this._save();
    }

    _save(){
        this.props.record.update({
            [this.props.name]:this.state.grade,
        })
    }
}

GradeWidget.template="grade_widget";
registry.category("fields").add("grade_widget",{
    component:GradeWidget,
});
