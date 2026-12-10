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

    
})