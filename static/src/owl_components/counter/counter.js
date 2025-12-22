/** @odoo-module **/

import {Component,useState} from "@odoo/owl";
import {registry} from "@web/core/registry"

export class Counter extends Component {
    static template = "school_counter";

    setup() {

        this.state = useState({
            counter1: 1,
            counter2: 1
        })
    }

    increment_1() {
        this.state.counter1 += 1;
    }
    increment_2() {
        this.state.counter2 += 1;
    }

    decrement_1() {
        if (this.state.counter1>1)
          this.state.counter1 -= 1;

    }
    decrement_2() {
        if (this.state.counter2>1)
          this.state.counter2 -= 1;

    }

}

registry.category("actions").add("school_owl_counter", Counter)