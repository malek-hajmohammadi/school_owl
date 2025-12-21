# from odoo import http


# class SchoolOwl(http.Controller):
#     @http.route('/school_owl/school_owl', auth='public')
#     def index(self, **kw):
#         return "Hello, world"

#     @http.route('/school_owl/school_owl/objects', auth='public')
#     def list(self, **kw):
#         return http.request.render('school_owl.listing', {
#             'root': '/school_owl/school_owl',
#             'objects': http.request.env['school_owl.school_owl'].search([]),
#         })

#     @http.route('/school_owl/school_owl/objects/<model("school_owl.school_owl"):obj>', auth='public')
#     def object(self, obj, **kw):
#         return http.request.render('school_owl.object', {
#             'object': obj
#         })

