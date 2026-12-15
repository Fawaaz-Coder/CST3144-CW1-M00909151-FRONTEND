var app = new Vue({
    el: "#app",
    data: {
        siteName: "After School Activities",
        serverUrl: "https://m00909151-after-school.onrender.com",
        lessons: [],
        cart: [],
        showCart: false,
        sortAttribute: 'topic',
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
    created: function () {
        this.fetchLessons();
    },
    computed: {
        cartItemCount: function () {
            return this.cart.reduce(function (total, item) {
                return total + item.quantity;
            }, 0);
        },
        cartTotalPrice: function () {
            return this.cart.reduce(function (total, item) {
                return total + (item.lesson.price * item.quantity);
            }, 0);
        },
        isNameValid: function () {
            var first = this.order.firstName.trim();
            var last = this.order.lastName.trim();
            if (!first || !last) {
                return false;
            }
            var fullName = first + last;
            for (var i = 0; i < fullName.length; i++) {
                var char = fullName[i];
                if (!((char >= 'a' && char <= 'z') || (char >= 'A' && char <= 'Z') || char === ' ')) {
                    return false;
                }
            }
            return true;
        },
        isPhoneValid: function () {
            var phone = String(this.order.phone).trim();
            if (!phone) {
                return false;
            }
            var hasDigit = false;
            for (var i = 0; i < phone.length; i++) {
                var char = phone[i];
                if (i === 0 && char === '+') {
                    continue;
                }
                if (char < '0' || char > '9') {
                    return false;
                }
                hasDigit = true;
            }
            return hasDigit;
        },
        isZipValid: function () {
            var zip = String(this.order.zip).trim();
            if (!zip) {
                return true;
            }
            for (var i = 0; i < zip.length; i++) {
                var char = zip[i];
                if (char < '0' || char > '9') {
                    return false;
                }
            }
            return true;
        },
        isCheckoutEnabled: function () {
            return this.isNameValid && this.isPhoneValid && this.isZipValid && this.cart.length > 0;
        },
        teacherList: function () {
            var teachers = [];
            this.lessons.forEach(function (lesson) {
                if (lesson.teacher) {
                    var fullName = lesson.teacher.firstName + ' ' + lesson.teacher.lastName;
                    if (teachers.indexOf(fullName) === -1) {
                        teachers.push(fullName);
                    }
                }
            });
            return teachers.sort();
        },
        sortedLessons: function () {
            var list = this.lessons.slice();

            if (this.selectedTeacher) {
                var teacherFilter = this.selectedTeacher;
                list = list.filter(function (lesson) {
                    if (!lesson.teacher) {
                        return false;
                    }
                    var fullName = lesson.teacher.firstName + ' ' + lesson.teacher.lastName;
                    return fullName === teacherFilter;
                });
            }

            var attr = this.sortAttribute;
            var order = this.sortOrder;

            list.sort(function (a, b) {
                var fieldA = a[attr];
                var fieldB = b[attr];

                if (typeof fieldA === 'string') {
                    fieldA = fieldA.toLowerCase();
                    fieldB = fieldB.toLowerCase();
                }

                if (fieldA < fieldB) {
                    return order === 'asc' ? -1 : 1;
                }
                if (fieldA > fieldB) {
                    return order === 'asc' ? 1 : -1;
                }
                return 0;
            });

            return list;
        }
    },
    methods: {
        fetchLessons: function () {
            var self = this;
            fetch(self.serverUrl + '/lessons')
                .then(function (response) {
                    return response.json();
                })
                .then(function (data) {
                    self.lessons = data;
                })
                .catch(function (error) {
                    console.error('Error fetching lessons:', error);
                });
        },
        searchLessons: function () {
            var self = this;
            var query = self.searchQuery.trim();
            fetch(self.serverUrl + '/search?q=' + encodeURIComponent(query))
                .then(function (response) {
                    return response.json();
                })
                .then(function (data) {
                    self.lessons = data;
                })
                .catch(function (error) {
                    console.error('Error searching lessons:', error);
                });
        },
        canAddToCart: function (lesson) {
            return lesson.space > 0;
        },
        addToCart: function (lesson) {
            if (this.canAddToCart(lesson)) {
                lesson.space--;
                var existingItem = this.cart.find(function (item) {
                    return item.lesson._id === lesson._id;
                });

                if (existingItem) {
                    existingItem.quantity++;
                } else {
                    this.cart.push({
                        lesson: lesson,
                        quantity: 1
                    });
                }
            }
        },
        removeFromCart: function (cartItem) {
            var lessonInList = this.lessons.find(function (l) {
                return l._id === cartItem.lesson._id;
            });

            if (lessonInList) {
                lessonInList.space++;
            }

            cartItem.quantity--;
            if (cartItem.quantity <= 0) {
                var index = this.cart.indexOf(cartItem);
                if (index > -1) {
                    this.cart.splice(index, 1);
                }
            }

            if (this.cart.length === 0) {
                this.showCart = false;
            }
        },
        toggleCart: function () {
            this.showCart = !this.showCart;
            this.orderSubmitted = false;
        },
        submitOrder: function () {
            if (!this.isCheckoutEnabled) {
                return;
            }

            var self = this;
            var lessonIDs = [];
            var totalSpaces = 0;

            self.cart.forEach(function (item) {
                for (var i = 0; i < item.quantity; i++) {
                    lessonIDs.push(item.lesson._id);
                }
                totalSpaces += item.quantity;
            });

            var newOrder = {
                name: self.order.firstName + ' ' + self.order.lastName,
                phone: self.order.phone,
                lessonIDs: lessonIDs,
                space: totalSpaces,
                address: self.order.address,
                city: self.order.city,
                state: self.order.state,
                zip: self.order.zip,
                gift: self.order.gift,
                method: self.order.method
            };

            fetch(self.serverUrl + '/orders', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(newOrder)
            })
                .then(function (response) {
                    return response.json();
                })
                .then(function () {
                    var updatePromises = self.cart.map(function (item) {
                        return fetch(self.serverUrl + '/lessons/' + item.lesson._id, {
                            method: 'PUT',
                            headers: {
                                'Content-Type': 'application/json'
                            },
                            body: JSON.stringify({
                                space: item.lesson.space
                            })
                        });
                    });
                    return Promise.all(updatePromises);
                })
                .then(function () {
                    self.confirmationName = self.order.firstName + ' ' + self.order.lastName;
                    self.confirmationPhone = self.order.phone;
                    self.confirmationTotal = self.cartTotalPrice;
                    alert('Order Submitted');
                    self.orderSubmitted = true;
                    self.cart = [];
                    self.order.firstName = '';
                    self.order.lastName = '';
                    self.order.phone = '';
                    self.order.address = '';
                    self.order.city = '';
                    self.order.state = '';
                    self.order.zip = '';
                    self.order.gift = self.order.dontSendGift;
                })
                .catch(function (error) {
                    console.error('Error submitting order:', error);
                });
        }
    }
});
