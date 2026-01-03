import {Component, useState} from "@odoo/owl";
import {registry} from "@web/core/registry"
import { useInputField } from "@web/views/fields/input_field_hook";

export class Grade3Widget extends Component {
    setup() {

        useInputField({
            getValue:()=>this.props.record.data[this.props.name],
            parse:(value)=>this._parse(value),
        })

    }

    _parse(value){
        let v=parseFloat(value);
        if(isNaN(v)) v=0;
        if(v<0) v=0;
        if(v>20) v=20;

        return v;
    }

    get gradeColor() {
        const grade=this.props.record.data[this.props.name];
        return grade >= 10 ? "green" : "red";
    }
}
Grade3Widget.template = "grade_3_widget";
registry.category("fields").add("grade_3_widget", {
    component: Grade3Widget,
});

