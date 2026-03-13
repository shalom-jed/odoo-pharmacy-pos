from odoo import models, fields

class ProductTemplate(models.Model):
    _inherit = 'product.template'

    is_prescription_required = fields.Boolean(
        string="Requires Prescription", 
        default=False,
        help="Check this box if the customer needs a valid doctor's prescription to buy this medicine."
    )