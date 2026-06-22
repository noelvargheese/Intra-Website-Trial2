
const API_URL = "https://script.google.com/macros/s/AKfycbwaUGYoRjHtIk2ykfZZ0LZBCNXd5SoYAUkdFQC_JDBG_xJShc5KdblV-qmUMCUYNWzR/exec";

const DataManager = {

    async getAnnouncements() {
        return await fetch(`${API_URL}?type=announcements`)
            .then(r => r.json());
    },

    async getCirculars() {
        return await fetch(`${API_URL}?type=circulars`)
            .then(r => r.json());
    },

    async getEvents() {
        return await fetch(`${API_URL}?type=events`)
            .then(r => r.json());
    },

    async getSidebarLinks(side) {
        return await fetch(`${API_URL}?type=links&side=${side}`)
            .then(r => r.json());
    },

    async save(type, action, data) {

        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                type,
                action,
                data
            })
        });

        return await response.json();
    },

    async addAnnouncement(data) {
        return this.save("announcements", "add", data);
    },

    async updateAnnouncement(index, data) {
        return this.save("announcements", "update", { index, ...data });
    },

    async deleteAnnouncement(index) {
        return this.save("announcements", "delete", { index });
    },

    async addCircular(data) {
        return this.save("circulars", "add", data);
    },

    async updateCircular(index, data) {
        return this.save("circulars", "update", { index, ...data });
    },

    async deleteCircular(index) {
        return this.save("circulars", "delete", { index });
    },

    async addEvent(data) {
        return this.save("events", "add", data);
    },

    async updateEvent(index, data) {
        return this.save("events", "update", { index, ...data });
    },

    async deleteEvent(index) {
        return this.save("events", "delete", { index });
    },

    async addSidebarLink(data) {
        return this.save("links", "add", data);
    },

    async updateSidebarLink(index, data) {
        return this.save("links", "update", { index, ...data });
    },

    async deleteSidebarLink(index, side) {
        return this.save("links", "delete", { index, side });
    }
};
