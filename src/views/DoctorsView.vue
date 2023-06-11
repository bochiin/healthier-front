<script setup>
    import { NButton,NDataTable, NH3, NIcon, NSwitch } from 'naive-ui';
    import { h, onMounted, ref } from 'vue';
    import UserDescription from '../components/UserDescription.vue';
    import { useRouter } from 'vue-router';
    import { useDoctorStore }  from '../stores/doctor.store';
    import { PencilOutline } from '@vicons/ionicons5';

    const doctorStore = useDoctorStore()
    const pagination = ref(false)

    const router = useRouter()

    let data = ref();

    const createColumns = ({ edit, inactivate }) => {
        return [
            {
                title: "Nome",
                key: "name"
            },
            {
                title: "CRM",
                key: 'crm'
            },
            {
                title: "E-mail",
                key: "email"
            },
            {
                title: "Editar",
                key: "edit",
                render(row) {
                    return h(
                        NIcon,
                        {
                            size: 24, 
                            color: '#134880',
                            onClick: () => edit(row) 
                        
                        },
                        { default: () => h(PencilOutline)}
                    )
                }
            }, 
            {
                title: "Ativo",
                key: "activate",
                render(row) {
                    return h(
                        NSwitch,
                        {
                            value: row.ativo,
                            onUpdateValue: () => inactivate(row),
                            railStyle: ({ focused, checked}) => {
                                const style = {};

                                if(checked) {
                                    style.background = "#134880";
                                }

                                return style
                            }
                        },
                        { default: () => 'Ativo'}
                    )
                }
            }
        ]
    }

    onMounted(async () => {
        data.value = await doctorStore.findAllDoctors()
    })

    const columns = createColumns({
        edit(row) {
            router.push('/registerDoctor/' + row.id)
        },
        async inactivate(row) {
            row.ativo = !row.ativo

            await doctorStore.inactivateDoctor(row)
        }

    })

    function newDoctor() {
        router.push('/registerDoctor')
    }
</script>
<template>
    <UserDescription />

    <div style="padding-right: 200px; padding-left: 200px; padding-top: 30px;">
        <n-h3>Lista de Médicos</n-h3>

        <n-data-table
            :columns="columns"
            :data="data"
            :pagination="pagination"
            :bordered="true"
        />

        <n-button type="success" color="#134880" size="medium" :block="true" @click="newDoctor" style="margin-top: 30px;">
            Novo médico
        </n-button>
    </div>
</template>

<style scoped>

</style>