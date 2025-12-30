import { Component, useState, useRef, useEffect,onWillStart,onMounted,onWillRender,onRendered,
          onWillUnmount,onWillPatch,onPatched,onError} from "@odoo/owl";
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

        onWillStart(()=>{
            console.log("----------onWillStart---------");
        });

        onWillRender(()=>{
            console.log("----------onWillRender-------");
        });
        onRendered(()=>{
            console.log("---------onRendered--------");
        });
        onMounted(()=>{
            console.log("----------onMounted-------");
        });
        onWillPatch(()=>{
            console.log("----------onWillPatch-------");
        });
        onPatched(()=>{
            console.log("-------------onPatched-------");
            console.log("==================================");
        });
        onWillUnmount(()=>{
            console.log("----------onUnmounted-------");
        })

        onError((err)=>{
            console.log(err);
        })

    }
    get total() {
        return this.state.price * this.state.quantity;
    }

    onPriceInput(ev) {
        const new_price=Number(ev.target.value);
        if (new_price < 0){
            throw new Error("قیمت نباید منفی باشد!");
        }

        this.state.price = new_price;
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
