public with sharing class ContactController {

    @AuraEnabled(cacheable=true)
    public static List<Contact> searchContacts(String searchKey) {

        return [
            SELECT Id, Name
            FROM Contact
            WHERE Name LIKE :('%' + searchKey + '%')
            LIMIT 10
        ];
    }
}