/** @odoo-module **/

import {Component, useState, useEffect} from "@odoo/owl";
import {registry} from "@web/core/registry"


export class DiscountEffect extends Component {

    setup() {

        this.state = useState({
            price: 0,
            quantity: 0,

            showDiscountMessage: false

        })

        useEffect(() => {
                if (this.total > 1000) {
                    this.state.showDiscountMessage = true;
                    console.log("شامل تخفیف می شود");
                } else {
                    this.state.showDiscountMessage = false;
                }

            },
            () => [this.total]);
    }

    get total() {
        return this.state.price * this.state.quantity;
    }

    onPriceInput(ev) {
        this.state.price = Number(ev.target.value);
    }

    onQuantityInput(ev) {
        this.state.quantity = Number(ev.target.value);
    }
}

DiscountEffect.template = "school_discount_effect_template"
registry.category("actions").add("school_discount_effect", DiscountEffect)
