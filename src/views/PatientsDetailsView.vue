<script setup>
    import UserDescription from '../components/UserDescription.vue';
    import { NH3, NSpace, NAvatar, NText } from 'naive-ui';
    import avatar1 from '../assets/imgs/avatar1.png'
    import { onMounted, ref } from 'vue';
    import Dygraph from 'dygraphs';
    import { usePatientStore } from '../stores/patients.store';
    import { getAge } from '../helpers/helperFunctions'


    function getFormatedData(dataArray) {
        var r = "time,rate\n";
        for (var i = 0; i < dataArray.length; i++) {
            r += dataArray[i].time/1000; // Convertendo para segundos
            r += "," + dataArray[i].rate;
            r += "\n";
        }

        return r;
    }

    const props = defineProps({
        patientId: {
            type: Number,
            required: true
        }
    })

    // Darken a color
    function darkenColor(colorStr) {
        // Defined in dygraph-utils.js
        var color = Dygraph.toRGB_(colorStr);
        color.r = Math.floor((255 + color.r) / 2);
        color.g = Math.floor((255 + color.g) / 2);
        color.b = Math.floor((255 + color.b) / 2);
        return 'rgb(' + color.r + ',' + color.g + ',' + color.b + ')';
    }

    function barChartPlotter(e) {
        var ctx = e.drawingContext;
        var points = e.points;
        var y_bottom = e.dygraph.toDomYCoord(0);

        ctx.fillStyle = darkenColor(e.color);

        // Find the minimum separation between x-values.
        // This determines the bar width.
        var min_sep = Infinity;
        for (let i = 1; i < points.length; i++) {
          var sep = points[i].canvasx - points[i - 1].canvasx;
          if (sep < min_sep) min_sep = sep;
        }
        var bar_width = Math.floor(2.0 / 3 * min_sep);

        // Do the actual plotting.
        for (let i = 0; i < points.length; i++) {
          var p = points[i];
          var center_x = p.canvasx;

          ctx.fillRect(center_x - bar_width / 2, p.canvasy,
              bar_width, y_bottom - p.canvasy);

          ctx.strokeRect(center_x - bar_width / 2, p.canvasy,
              bar_width, y_bottom - p.canvasy);
        }
    }

    const currentPatient = ref({});
    const patientStore = usePatientStore()

    function getDataSleepPeriodFormated(sleepPeriods) {
        let data = "Dia, Horas de sono\n"

        for(let period of sleepPeriods) {
            let dateStart = new Date(period.dateStart)
            let dateEnd = new Date(period.dateEnd)

            var hours = Math.abs(dateStart - dateEnd) / 36e5;


            data += getDateFormated(dateStart) + "," + hours +"\n"
        }

        return data
    }

    function getDateFormated(date) {
        let month = date.getUTCMonth() + 1; //months from 1-12
        let day = date.getUTCDate();
        let year = date .getUTCFullYear();

        return year + "/" + month + "/" + day;
    }

    onMounted(async () => {
        let patient = await patientStore.findById(props.patientId)

        currentPatient.value = patient

        let sleepPeriods = await patientStore.findSleepPeriod(props.patientId)
        
        let firstDate = new Date(sleepPeriods[0].dateStart)
        firstDate.setDate(firstDate.getDate() - 1)
        let endDate = new Date(sleepPeriods[sleepPeriods.length - 1].dateEnd)

        new Dygraph(
              document.getElementById("sleep-period"),
              getDataSleepPeriodFormated(sleepPeriods),
              {
                title: 'Periodos de sono',
                includeZero: true,
                dateWindow: [ firstDate, endDate ],
                animatedZooms: true,
                plotter: barChartPlotter,
                axes: {
                  x: {
                    drawGrid: false
                  }
                }
            }
        );


        let weights = await patientStore.findWeights(props.patientId)
        let sortedWeights = weights.sort((a, b) => new Date(a.date) - new Date(b.date))

        console.log(sortedWeights)

        let firstDateWeight = new Date(sortedWeights[0].date)
        firstDateWeight.setDate(firstDateWeight.getDate() - 1)

        let endDateWeight = new Date(sortedWeights[sortedWeights.length - 1].date)
        endDateWeight.setDate(endDateWeight.getDate() + 1)

        console.log(firstDateWeight)
        console.log(endDateWeight)

        new Dygraph(
                document.getElementById("weight-historic"),
                getWeighHistoricFormatted(sortedWeights),
                {
                    title: "Histórico de Peso",
                    dateWindow: [ firstDateWeight, endDateWeight ],
                }
            )
    })


 
    Dygraph.onDOMready(function onDOMready() {

        fetch("http://localhost:8080/api/getLast5MinutesECGRecord?" + new URLSearchParams({email: JSON.parse(localStorage.getItem("user"))['email']}),{
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + JSON.parse(localStorage.getItem("user"))['token'],
            }
        }).then(function (response) {
            return response.json();
        }).then(function (data) {
            let g = new Dygraph(
                document.getElementById("graphdiv"),
                getFormatedData(data),
                {
                    title: 'Titulo', 
                    width: 1100,
                 }
            );

        }).catch(function (err) {
            console.log('Fetch Error :-S', err);
        });

    })

    function getWeighHistoricFormatted(weights) {
        let data = "Data, Peso\n";

        for(let weight of weights) {

            let date = new Date(weight.date)

            data += getDateFormated(date) + "," + weight.kilograms + "\n"
        }

        console.log(data)

        return data;
    }

</script>


<template>
    <UserDescription />
    <n-space vertical class="monitoramento" style="width: fit-content;">
        <n-h3>Monitoramento do paciente</n-h3>
        <n-space  align="center" style="padding-left: 20px;">
            <n-avatar
                round
                :size="48"
                :src="avatar1"
            />
            <n-text strong style="font-size: large;">
                {{ currentPatient.name + " " + currentPatient.surname }}
            </n-text>
        </n-space>
        <n-space vertical style="padding-left: 100px;">
            <n-text depth="1">
                Idade: {{ getAge(currentPatient.dateOfBirth) }}
                <br/>
            </n-text>
            
            <div id="sleep-period"></div>
            <br/>
            <div id="weight-historic"></div>
        </n-space>
        
        <br/>
        <br/>
    </n-space>
    
    
</template>

<style>
    .monitoramento {
        padding-left: 3%;
    }
</style>