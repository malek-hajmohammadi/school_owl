import { Component, useState, useRef, useEffect } from "@odoo/owl";
import {registry} from "@web/core/registry"


export class PriceRef extends Component {
    setup() {
        this.state = useState({
            price: 0,
            quantity: 0
        });

        this.priceInputRef=useRef("priceInput");
        this.counter=0;

        useEffect(()=>{
            this.priceInputRef.el.focus();
        },()=>[]);

    }
    get total() {
        return this.state.price * this.state.quantity;
    }

    onPriceInput(ev) {
        this.state.price = Number(ev.target.value);

    }

    onQuantityInput(ev) {
        this.state.quantity =Number(ev.target.value);
    }

    send_to_app(){
        this.counter++;
        this.state.price=0;
        this.state.quantity=0;
        this.priceInputRef.el.focus();

    }


}
PriceRef.template="school_price_ref_template"
registry.category("actions").add("school_price_ref", PriceRef)
