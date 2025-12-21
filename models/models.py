# from odoo import models, fields, api


# class school_owl(models.Model):
#     _name = 'school_owl.school_owl'
#     _description = 'school_owl.school_owl'

#     name = fields.Char()
#     value = fields.Integer()
#     value2 = fields.Float(compute="_value_pc", store=True)
#     description = fields.Text()
#
#     @api.depends('value')
#     def _value_pc(self):
#         for record in self:
#             record.value2 = float(record.value) / 100

