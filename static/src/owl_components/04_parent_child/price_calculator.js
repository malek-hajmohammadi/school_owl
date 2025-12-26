/** @odoo-module **/

import {Component,useState} from "@odoo/owl";


export class PriceCalculator extends Component {

    onPriceInput(ev){
        this.props.onPriceChange(Number(ev.target.value))
    }

    onQuantityInput(ev){
        this.props.onQuantityChange(Number(ev.target.value))
    }

}
PriceCalculator.template="owl_price_cal_template"