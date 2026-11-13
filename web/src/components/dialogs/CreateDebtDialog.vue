<template>
    <v-dialog v-model="createDebtDialog" persistent max-width="400px">

        <template v-slot:activator="{ props }">
            <v-btn color="primary" variant="flat"
                   :icon="mobile"
                   :aria-label="$t('debts.addDebt')" :title="$t('debts.addDebt')"
                   v-bind="props">
                <v-icon :start="!mobile">mdi-plus</v-icon><template v-if="!mobile">{{ $t('debts.addDebt') }}</template>
            </v-btn>
        </template>

        <v-card>
            <v-form ref="form" v-model="valid" lazy-validation>
                <v-card-title>
                    <span class="text-h5">New Debt</span>
                </v-card-title>
                <v-card-text>
                    <v-container>
                        <v-row>
                            <v-col>
                                <v-text-field v-model="newDebt.title" label="Title*" type="text"
                                              :rules="titleRules"></v-text-field>
                                <MoneyField v-model="newDebt.initialDebt" label="Initial Debt*"
                                            :rules="amountRules"/>
                                <DatePicker v-bind:date="newDebt.debtStartDate" label="Date*"
                                            :rules="dateRules"
                                            v-on:date-selected="updateDate($event)"/>
                                <v-textarea
                                        name="description"
                                        rows="2"
                                        label="Description"
                                        v-model="newDebt.description"
                                ></v-textarea>
                            </v-col>
                        </v-row>
                    </v-container>
                    <small>*indicates required field</small>
                </v-card-text>
                <v-card-actions>
                    <v-spacer></v-spacer>
                    <v-btn color="primary" variant="text" @click="createDebtDialog = false">Close</v-btn>
                    <v-btn color="primary" variant="text" @click="submit()">Save</v-btn>
                </v-card-actions>
            </v-form>
        </v-card>
    </v-dialog>
</template>

<script>
import DatePicker from "@/components/DatePicker.vue";
import MoneyField from "@/components/MoneyField.vue";

export default {
    components: {DatePicker, MoneyField},
    data: function () {
        return {
            valid: true,
            createDebtDialog: false,
            titleRules: [
                value => !!(value && value.trim()) || 'Required.',
            ],
            amountRules: [
                value => !!value || 'Required.',
            ],
            dateRules: [
                value => !!value || 'Required.',
            ],
            newDebt: {}
        }
    },
    computed: {
        mobile() {
            return this.$vuetify.display.smAndDown;
        }
    },
    methods: {
        updateDate(date) {
            this.newDebt.debtStartDate = date
        },
        async submit() {
            const {valid} = await this.$refs.form.validate();
            if (valid) {
                this.newDebt.currentDebt = this.newDebt.initialDebt;
                this.$emit('save-debt', this.newDebt);
                // Reassign (not mutate) so the emitted object stays intact for the caller.
                this.newDebt = {};
                this.createDebtDialog = false;
            }
        }
    },
}
</script>
