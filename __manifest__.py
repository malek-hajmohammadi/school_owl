{
    'name': "school_owl",

    'summary': "Short (1 phrase/line) summary of the module's purpose",

    'description': """
Long description of module's purpose
    """,

    'author': "My Company",
    'website': "https://www.yourcompany.com",

    # Categories can be used to filter modules in modules listing
    # Check https://github.com/odoo/odoo/blob/15.0/odoo/addons/base/data/ir_module_category_data.xml
    # for the full list
    'category': 'owl learning',
    'version': '0.1',

    # any module necessary for this one to work correctly
    'depends': ['base'],
    "assets": {
        "web.assets_backend": [
            "school_owl/static/src/**/*.js",
            "school_owl/static/src/**/*.xml",
            "school_owl/static/src/**/*.css",
        ],
    },

    # always loaded
    'data': [
        'security/ir.model.access.csv',
        'views/owl_student_views.xml',
        'views/client_actions.xml',
        'views/menu.xml',
    ],
    # only loaded in demonstration mode
    'demo': [
        'demo/demo.xml',
    ],
}
