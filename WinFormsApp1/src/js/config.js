export const AppConfig = {
    data: null,

    async load() {
        console.log("iniciando leitura")
        const response = await fetch("/config.json");
        this.data = await response.json();
    },

    get(key) {
        return this.data ? this.data[key] : null;
    }
};
