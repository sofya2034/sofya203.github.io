describe('Проверка авторизации', function () {

   it('Верный логин и верный пароль', function () {
        cy.visit('https://login.qa.studio/');//Зашел на сайт
        cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)');//Проверил цвет кнопки вост пароль

        cy.get('#mail').type('german@dolnikov.ru');//ввел верный логин
        cy.get('#pass').type('qa_one_love1');//ввел верный пароль
        cy.get('#loginButton').click();//нажал войти

        cy.get('#messageHeader').contains('Авторизация прошла успешно');//проверяю, что после авт вижу текст
        cy.get('#messageHeader').should('be.visible');//Текст виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible');//есть крестик и он виден пользователю
    })
     it('Верный логин и неверный пароль', function () {
        cy.visit('https://login.qa.studio/');//Зашел на сайт
        cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)');//Проверил цвет кнопки вост пароль

        cy.get('#mail').type('german@dolnikov.ru');//ввел верный логин
        cy.get('#pass').type('qa_one_love7');//ввел неверный пароль
        cy.get('#loginButton').click();//нажал войти

        cy.get('#messageHeader').contains('Такого логина или пароля нет');//проверяю, что после авт вижу текст
        cy.get('#messageHeader').should('be.visible');//Текст виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible');//есть крестик и он виден пользователю
    })
    it('Неверный логин и верный пароль', function () {
        cy.visit('https://login.qa.studio/');//Зашел на сайт
        cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)');//Проверил цвет кнопки вост пароль

        cy.get('#mail').type('german@dolkov.ru');//ввел неверный логин
        cy.get('#pass').type('qa_one_love1');//ввел верный пароль
        cy.get('#loginButton').click();//нажал войти

        cy.get('#messageHeader').contains('Такого логина или пароля нет');//проверяю, что после авт вижу текст
        cy.get('#messageHeader').should('be.visible');//Текст виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible');//есть крестик и он виден пользователю
    })
     it('Невалидный логин и верный пароль', function () {
        cy.visit('https://login.qa.studio/');//Зашел на сайт
        cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)');//Проверил цвет кнопки вост пароль

        cy.get('#mail').type('germandolkov.ru');//ввел невалидный логин, буз @
        cy.get('#pass').type('qa_one_love1');//ввел верный пароль
        cy.get('#loginButton').click();//нажал войти

        cy.get('#messageHeader').contains('Нужно исправить проблему валидации');//проверяю, что после авт вижу текст
        cy.get('#messageHeader').should('be.visible');//Текст виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible');//есть крестик и он виден пользователю
    })
     it('логин со строчными буквами и верный пароль', function () {
        cy.visit('https://login.qa.studio/');//Зашел на сайт
        cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)');//Проверил цвет кнопки вост пароль

        cy.get('#mail').type('GerMan@Dolnikov.ru');//ввел логин со строчными буквами
        cy.get('#pass').type('qa_one_love1');//ввел верный пароль
        cy.get('#loginButton').click();//нажал войти

        cy.get('#messageHeader').contains('Авторизация прошла успешно');//проверяю, что после авт вижу текст
        cy.get('#messageHeader').should('be.visible');//Текст виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible');//есть крестик и он виден пользователю
    })
    it('Восстановление пароля', function () {
        cy.visit('https://login.qa.studio/');//Зашел на сайт
        cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)');//Проверил цвет кнопки вост пароль

        cy.get('#forgotEmailButton').click();//нажала восстановить пароль

        cy.get('#mailForgot').type('german@dolnikov.ru');//ввел почту для востановления
        cy.get('#restoreEmailButton').click();//нажал отправить код


        cy.get('#messageHeader').contains('Успешно отправили пароль на e-mail');//проверяю на совпадение текст
        cy.get('#messageHeader').should('be.visible');//Текст виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible');//есть крестик и он виден пользователю
    })
})




//Найти поле логин и ввести правильный логин
//Найти поле пароль и ввести правильный пароль
//Найти кнопку Войти и нажать на нее
//Проверить, что авторизация прошла успешно