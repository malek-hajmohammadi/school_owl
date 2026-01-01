import { Component, useState, useRef, useEffect,onWillStart,onMounted,onWillRender,onRendered,
    onWillUnmount,onWillUpdateProps,onWillPatch,onPatched,onWillDestroy,onError } from "@odoo/owl";
import {registry} from "@web/core/registry"



export class PriceRef extends Component {
    setup() {
        this.state = useState({
            price: 0,
            quantity: 0
        });

        this.priceInputRef=useRef("priceInput");

        this.send_count=0;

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
        this.state.price =0;
        this.state.quantity = 0;
        this.send_count++;
        this.priceInputRef.el.focus();
    }




}
PriceRef.template="school_price_ref_template"
registry.category("actions").add("school_price_ref", PriceRef)
