/** @odoo-module **/

import {Component,useState} from "@odoo/owl";
import {registry} from "@web/core/registry";
import {PriceCalculator} from "./price_calculator";
import {Discount} from "./discount";
import {ColorBox} from "./color_box";


export class MainPrj extends Component {

    static components={
        PriceCalculator,
        Discount,
        ColorBox
    };

    setup() {

        this.state = useState({
            price:0,
            quantity:0,

            discount:0,

            color:'green',

            place:'body'

        })


    }
    get total(){
        return this.state.price + this.state.quantity;
    }

    updatePrice(value){
        this.state.price=value;
    }

    updateQuantity(value){
        this.state.quantity=value;
    }

    updateDiscount(value){
        this.state.discount=value;
    }

    updateColor(value){
        this.state.color=value;
    }

}
MainPrj.template="school_main_prj_template"
registry.category("actions").add("school_main_prj", MainPrj)
