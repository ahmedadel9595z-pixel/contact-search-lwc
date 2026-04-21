import { LightningElement, wire } from 'lwc';
import searchContacts from '@salesforce/apex/ContactController.searchContacts';

export default class ContactSearch extends LightningElement {

    searchKey = '';

    @wire(searchContacts, { searchKey: '$searchKey' })
    contacts;

    handleChange(event) {
        this.searchKey = event.target.value;
    }
}