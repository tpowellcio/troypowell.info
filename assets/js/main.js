jQuery(document).ready(function($) {

    var contactValues = {
        email: ['t','r','o','y','d','p','o','w','e','l','l','@','g','m','a','i','l','.','c','o','m'].join(''),
        phone: ['5','1','2','7','5','7','6','3','5','6'].join('')
    };

    $('.contact-reveal, .print-contact-reveal').on('click', function(e) {
        e.preventDefault();

        var type = $(this).data('contactType');
        var value = contactValues[type];

        if (!value) return;

        $('<span class="contact-value"></span>')
            .text(type === 'phone' ? value.replace(/^(\d{3})(\d{3})(\d{4})$/, '$1-$2-$3') : value)
            .insertBefore(this);
        $(this).remove();
    });

    $('.print-email').text(contactValues.email);
    $('.print-phone').text(function() {
        return contactValues.phone.replace(/^(\d{3})(\d{3})(\d{4})$/, '$1-$2-$3');
    });

    /*======= Skillset *=======*/

    $('.level-bar-inner').css('width', '0');

    $(window).on('load', function() {

        $('.level-bar-inner').each(function() {

            var itemWidth = $(this).data('level');

            $(this).animate({
                width: itemWidth
            }, 800);

        });

    });

});