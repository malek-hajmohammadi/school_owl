/** @odoo-module **/

import {Component,useState} from "@odoo/owl";


export class Discount extends Component {

    onDiscountInput(ev){
        this.props.onDiscountChange(Number(ev.target.value))
    }

}
Discount.template="owl_discount_template"