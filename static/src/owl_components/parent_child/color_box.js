/** @odoo-module **/

import {Component,useState} from "@odoo/owl";


export class ColorBox extends Component {

    onChange(ev){
        this.props.onColorChange(ev.target.value)
    }

}
ColorBox.template="owl_color_template"