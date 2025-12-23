/** @odoo-module **/

import {Component,useState} from "@odoo/owl";
import {registry} from "@web/core/registry"


export class StateSamples extends Component {

    setup() {

        this.state = useState({
            price:0,
            quantity:0,

            discount:0,

            color:'red'


        })
    }

    get total(){
        return this.state.price* this.state.quantity;
    }

    /*-------sample 2 --------*/
    get discountPriceA(){
        return 100-(100*this.state.discount/100)
    }
    get discountPriceB(){
        return 200-(100*this.state.discount/100)
    }

    /*-----sample 3 --------*/

    onColorChange(ev){
        this.state.color=ev.target.value;

    }




}
StateSamples.template="school_state_samples_template"
registry.category("actions").add("school_state_samples", StateSamples)
