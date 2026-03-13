{
    'name': 'Tringledo POS Theme',
    'version': '1.0',
    'category': 'Point of Sale',
    'summary': 'Custom branding and logic for Pharmacy POS',
    'depends': ['point_of_sale', 'product'],
    'data': [
        'views/product_views.xml',
    ],
'assets': {
        'point_of_sale._assets_pos': [
            'tringledo_theme/static/src/scss/pos_theme.scss',
            'tringledo_theme/static/src/xml/pos_navbar.xml',
            'tringledo_theme/static/src/js/product_screen.js',
        ],
    },
    'installable': True,
    'application': False,
}