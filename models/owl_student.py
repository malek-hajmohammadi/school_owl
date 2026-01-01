from odoo import models, fields, api


class OwlStudent(models.Model):
    _name = 'owl.student'
    _description = 'Student'

    name = fields.Char(string="نام و نام خانوادگی")
    student_code = fields.Char(string='کد دانشجویی')
    age=fields.Integer(string="سن")
    grade=fields.Float(string='معدل')

