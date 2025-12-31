<template>
    <section class="CTable tabla-estado">
        <div class="CTable-table--wrapper">
            <table class="CTable-table">
                <thead class="CTable-table--thead">
                    <tr>
                        <th class="CTable-table--th CTable-table--th_check">
                            <input type="checkbox" ref="selectAllCheckbox" :checked="allVisibleSelected"
                                @change="toggleAll" />
                            Todos
                        </th>
                        <th class="CTable-table--th">
                            <div class="CTable-table--head">
                                No Solicitud
                                <!-- <input class="CTable-input" type="text" v-model="filters.noSolicitud" @input="filterData" /> -->
                            </div>
                        </th>
                        <th class="CTable-table--th">
                            <div class="CTable-table--head">
                                Socio
                                <!-- <input class="CTable-input" type="text" v-model="filters.socio" @input="filterData" /> -->
                            </div>
                        </th>
                        <th class="CTable-table--th">
                            <div class="CTable-table--head">
                                IP Name
                                <!-- <input class="CTable-input" type="text" v-model="filters.ip" @input="filterData" /> -->
                            </div>
                        </th>
                        <th class="CTable-table--th">
                            <div class="CTable-table--head">
                                Código
                                <!-- <input class="CTable-input" type="text" v-model="filters.codigo" @input="filterData" /> -->
                            </div>
                        </th>
                        <th class="CTable-table--th">
                            <div class="CTable-table--head">
                                Cédula
                                <!-- <input class="CTable-input" type="text" v-model="filters.cedula" @input="filterData" /> -->
                            </div>
                        </th>
                        <th class="CTable-table--th">
                            <div class="CTable-table--head">Monto Anticipo</div>
                        </th>
                        <th class="CTable-table--th">
                            <div class="CTable-table--head">
                                Asunto
                                <!-- <select class="CTable-input" v-model="filters.asunto" @change="filterData">
                                    <option value="">Todos</option>
                                    <option value="Pago de Regalías">Pago de Regalías</option>
                                    <option value="Anticipo de Regalías">Anticipo de Regalías</option>
                                </select> -->
                            </div>
                        </th>
                        <th class="CTable-table--th">
                            <div class="CTable-table--head">
                                Estado
                                <!-- <select v-model="filters.estado" @change="filterData">
                                    <option value="">Todos</option>
                                    <option value="En trámite">En trámite</option>
                                    <option value="Aprobado">Aprobado</option>
                                    <option value="Pagado">Pagado</option>
                                    <option value="Rechazado">Rechazado</option>
                                </select> -->
                            </div>
                        </th>
                        <th class="CTable-table--th">
                            <div class="CTable-table--head">
                                Fecha
                                <!-- <input type="date" v-model="filters.fecha" @input="filterData" /> -->
                            </div>
                        </th>
                        <th class="CTable-table--th">Observaciones</th>
                        <th class="CTable-table--th">Acciones</th>
                    </tr>
                </thead>
                <tbody class="CTable-table--tbody">
                    <tr v-for="(request, index) in paginatedRequests" :key="request.id || index">
                        <td class="CTable-table--td CTable-table--th_check">
                            <input type="checkbox" v-model="selectedRows" :value="request" />
                        </td>
                        <td class="CTable-table--td">{{ request.numeroSolicitud }}</td>
                        <td class="CTable-table--td">{{ request.nombre_completo }}</td>
                        <td class="CTable-table--td">{{ request.ipName }}</td>
                        <td class="CTable-table--td">{{ request.codigoSocio }}</td>
                        <td class="CTable-table--td">{{ request.cedulaUsuario }}</td>
                        <td class="CTable-table--td">
                            <span v-if="request.descripcionTipoSolicitud === 'Anticipo de Regalías'">
                                $ {{ request.montoAPMostrar }}
                            </span>
                        </td>
                        <td class="CTable-table--td">
                            {{ request.descripcionTipoSolicitud }}
                        </td>
                        <td class="CTable-table--td">
                            <div class="CTable-status" :class="{
                  'CTable-status--paid':
                    request.descripcionEstadoSolicitud === 'Pagado',
                  'CTable-status--rejected':
                    request.descripcionEstadoSolicitud === 'Rechazado',
                  'CTable-status--approved':
                    request.descripcionEstadoSolicitud === 'Aprobado',
                  'CTable-status--inprocess':
                    request.descripcionEstadoSolicitud === 'En trámite',
                  'CTable-status--inprocess':
                    request.descripcionEstadoSolicitud === 'Transacción en Proceso',
                }">
                                {{ request.descripcionEstadoSolicitud }}
                            </div>
                        </td>
                        <td class="CTable-table--td">{{ request.fechaFinalSolicitud }}</td>
                        <td class="CTable-table--observations CTable-table--td"
                            :data-full-text="request.observacionSolicitud">
                            {{ request.observacionSolicitud }}
                        </td>
                        <td class="CTable-table--td">
                            <div class="CTable-table--td-center">
                                <CButton :imgSrc="icon_update2" :buttonClass="'SmallButton'"
                                    :imgClass="'SmallButton-img'"
                                    @click="navigateTo('update-request', request.idSolicitud)" />
                            </div>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </section>
    <!-- Paginación -->
    <div class="CTable-pagination">
        <button @click="prevPage" :disabled="currentPage === 1" class="CTable-pagination--arrow">
            Anterior
        </button>
        <span class="CTable-pagination--num">{{ currentPage }} de {{ totalPages }}</span>
        <button @click="nextPage" :disabled="currentPage === totalPages" class="CTable-pagination--arrow">
            Siguiente
        </button>
    </div>
</template>
<script src="./RequestTable.script.js"></script>