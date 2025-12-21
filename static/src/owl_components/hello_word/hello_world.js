/** @odoo-module **/

import { Component } from "@odoo/owl";
import {registry} from "@web/core/registry"

export class HelloWorld extends Component {
    static template = "school_owl.HelloWorld";
}
registry.category("actions").add("helloword",HelloWorld)