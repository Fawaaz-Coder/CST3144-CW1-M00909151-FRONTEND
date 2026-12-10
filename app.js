var app = new Vue({
    el:"#app",
    data: {
        siteName: "After School Activities",
        serverUrl: "https:localhost:3000",
        lessons: [],
        cart: [],
        showCart: false,
        showAttribute: 'topic',
        sortOrder: 'asc',
        searchQuery: '',
        selectedTeacher: '',
        states: {
            AZ: "Abu Dhabi",
            DU: "Dubai",
            SH: "Sharjah",
            AJ: "Ajman",
            FU: "Fujairah",
            UQ: "Umm Al Quwain",
            RK: "Ras Al Khaimah"
        },
        order: {
            firstName: '',
            lastName: '',
            phone: '',
            address: '',
            city: '',
            state: '',
            zip: '',
            method: 'Home',
            sendGift: 'Send as a gift',
            dontSendGift: 'Do not send as a gift',
            gift: 'Do not send as a gift'
        },
        orderSubmitted: false,
        confirmationName: '',
        confirmationPhone: '',
        confirmationTotal: 0
    },
    created: function (){
        this.fetchLessons();
    },
    computed:{
        cartItemCount: function (){
            return this.cart.reduce(function (total, item) {
                return total + item.quantity;
            }, 0);
        },
        cartTotalPrice: function (){
            return this.cart.reduce(function (total, item) {
                return total + (item.lesson.price * item.quantity);
            }, 0);
        },
        isNameValid: function (){
            var first = this.order.firstName.trim();
            var last = this.order.lastName.trim();
            if(!first || !last){
                return false;
            }
            var fullName = first + last;
            for (var i =0; i<fullName.length; i++){
                var char = fullName[i];
                if(!((char >= 'a' && char <= 'z') || (char >= 'A' && char <='Z') || char === '')){
                    return false;
                }
            }
            return true;
        },
        isPhoneValid: function (){}
    }

})