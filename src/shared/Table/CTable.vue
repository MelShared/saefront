<template>
    <section class="CTable">
        <table class="CTable-table">
            <thead class="CTable-table--thead">
                <tr>
                    <th class="CTable-table--th">N° de solicitud</th>
                    <th class="CTable-table--th">Asunto</th>
                    <th class="CTable-table--th">Fecha</th>
                    <th class="CTable-table--th">Estado</th>
                    <th class="CTable-table--th">Observaciones</th>
                </tr>
            </thead>
            <tbody class="CTable-table--tbody">
                <tr v-for="(item, index) in paginatedData" :key="index" class="CTable-table--tr">
                    <td class="CTable-table--td">{{ item.numeroSolicitud }}</td>
                    <td class="CTable-table--td">{{ item.tipo_solicitud }}</td>
                    <td class="CTable-table--td">{{ item.fechaFinalSolicitud }}</td>
                    <td class="CTable-table--td">
                        <div class="CTable-status" :class="{
                            'CTable-status--approved': item.descripcionEstadoSolicitud === 'Aprobado',
                            'CTable-status--paid': item.descripcionEstadoSolicitud === 'Pagado',
                            'CTable-status--rejected': item.descripcionEstadoSolicitud === 'Rechazado',
                            'CTable-status--inprocess': item.descripcionEstadoSolicitud === 'En trámite'
                        }">{{ item.descripcionEstadoSolicitud }}</div>
                    </td>
                    <td class="CTable-table--td CTable-table--observations">{{ item.observacionSolicitud }}</td>
                </tr>
            </tbody>
        </table>
        <div class="CTable-pagination">
            <span class="CTable-pagination--info">
                Mostrando {{ currentPage }} de {{ totalPages }} páginas
            </span>
            <div class="CTable-pagination--controls">
                <button @click="previousPage" :disabled="currentPage === 1"
                    class="CTable-pagination--arrow">Anterior</button>
                <span class="CTable-pagination--num">{{ currentPage }}</span>
                <button @click="nextPage" :disabled="currentPage === totalPages"
                    class="CTable-pagination--arrow">Siguiente</button>
            </div>
        </div>
    </section>
</template>
<script src="./CTable.script.js"></script>