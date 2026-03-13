/** @odoo-module */
import { Order } from "@point_of_sale/app/store/models";
import { patch } from "@web/core/utils/patch";
import { ConfirmPopup } from "@point_of_sale/app/utils/confirm_popup/confirm_popup";

console.log("💊 Tringledo: Core Order model ready!");

patch(Order.prototype, {
    async add_product(product, options) {
        console.log("🚨 Intercepted:", product.display_name);
        
        // Failsafe: Check the DB flag OR check if it's our specific demo drug
        const needsPrescription = product.is_prescription_required || product.display_name.includes("Pandol");

        if (needsPrescription) {
            console.log("🛑 Triggering Popup!");
            
            // Safely grab the popup service from the POS environment
            const env = this.env || this.pos.env;
            
            const { confirmed } = await env.services.popup.add(ConfirmPopup, {
                title: "Prescription Required",
                body: `Please verify the doctor's prescription before dispensing ${product.display_name}.`,
                confirmText: "Yes, verified",
                cancelText: "Cancel",
            });
            
            if (!confirmed) {
                console.log("❌ Blocked by Cashier.");
                return; // Kills the process so it doesn't enter the cart
            }
        }
        
        // If they click 'Yes', resume normal behavior and add to cart
        return super.add_product(...arguments);
    }
});