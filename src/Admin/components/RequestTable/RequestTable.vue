<template>
    <section class="CTable tabla-estado">
        <table class="CTable-table">
            <thead class="CTable-table--thead">
                <tr>
                    <th class="CTable-table--th">
                        <div class="CTable-table--head">
                            <template v-if="visibleFilters.noSolicitud">
                                <input class="CTable-input" type="text" v-model="filters.noSolicitud"
                                    @input="filterData" placeholder="Buscar..." style="width: 100%;" />
                                <button class="CTable-filter-btn" @click="closeFilter('noSolicitud')"
                                    title="Cerrar filtro" style="margin-left: 4px;">&#10006;</button>
                            </template>
                            <template v-else>
                                No Solicitud
                                <button class="CTable-filter-btn" @click="toggleFilterInput('noSolicitud')"
                                    title="Filtrar">&#128269;</button>
                            </template>
                        </div>
                    </th>
                    <th class="CTable-table--th">
                        <div class="CTable-table--head">
                            <template v-if="visibleFilters.socio">
                                <input class="CTable-input" type="text" v-model="filters.socio" @input="filterData"
                                    placeholder="Buscar..." style="width: 100%;" />
                                <button class="CTable-filter-btn" @click="closeFilter('socio')" title="Cerrar filtro"
                                    style="margin-left: 4px;">&#10006;</button>
                            </template>
                            <template v-else>
                                Socio
                                <button class="CTable-filter-btn" @click="toggleFilterInput('socio')"
                                    title="Filtrar">&#128269;</button>
                            </template>
                        </div>
                    </th>
                    <th class="CTable-table--th">
                        <div class="CTable-table--head">
                            <template v-if="visibleFilters.ip">
                                <input class="CTable-input" type="text" v-model="filters.ip" @input="filterData"
                                    placeholder="Buscar..." style="width: 100%;" />
                                <button class="CTable-filter-btn" @click="closeFilter('ip')" title="Cerrar filtro"
                                    style="margin-left: 4px;">&#10006;</button>
                            </template>
                            <template v-else>
                                <span>IP Name</span>
                                <button class="CTable-filter-btn" @click="toggleFilterInput('ip')"
                                    title="Filtrar">&#128269;</button>
                            </template>
                        </div>
                    </th>
                    <th class="CTable-table--th">
                        <div class="CTable-table--head">
                            <template v-if="visibleFilters.codigo">
                                <input class="CTable-input" type="text" v-model="filters.codigo" @input="filterData"
                                    placeholder="Buscar..." style="width: 100%;" />
                                <button class="CTable-filter-btn" @click="closeFilter('codigo')" title="Cerrar filtro"
                                    style="margin-left: 4px;">&#10006;</button>
                            </template>
                            <template v-else>
                                <span>Código</span>
                                <button class="CTable-filter-btn" @click="toggleFilterInput('codigo')"
                                    title="Filtrar">&#128269;</button>
                            </template>
                        </div>
                    </th>
                    <th class="CTable-table--th">
                        <div class="CTable-table--head">
                            <template v-if="visibleFilters.cedula">
                                <input class="CTable-input" type="text" v-model="filters.cedula" @input="filterData"
                                    placeholder="Buscar..." style="width: 100%;" />
                                <button class="CTable-filter-btn" @click="closeFilter('cedula')" title="Cerrar filtro"
                                    style="margin-left: 4px;">&#10006;</button>
                            </template>
                            <template v-else>
                                <span>Cédula</span>
                                <button class="CTable-filter-btn" @click="toggleFilterInput('cedula')" title="Filtrar">
                                    &#128269;
                                </button>
                                <div v-if="visibleFilters.cedula">
                                    <input class="CTable-input" type="text" v-model="filters.cedula"
                                        @input="filterData" />
                                </div>
                            </template>
                        </div>
                    </th>
                    <th class="CTable-table--th">
                        <div class="CTable-table--head">
                            <template v-if="visibleFilters.asunto">
                                <select class="CTable-input" v-model="filters.asunto" @change="filterData">
                                    <option value="">Todos</option>
                                    <option value="Pago de Regalías">Pago de Regalías</option>
                                    <option value="Anticipo de Regalías">Anticipo de Regalías</option>
                                </select>
                                <button class="CTable-filter-btn" @click="closeFilter('asunto')" title="Cerrar filtro"
                                    style="margin-left: 4px;">&#10006;</button>
                            </template>
                            <template v-else>
                                Asunto
                                <button class="CTable-filter-btn" @click="toggleFilterInput('asunto')"
                                    title="Filtrar">&#128269;</button>
                            </template>
                        </div>
                    </th>
                    <th class="CTable-table--th">
                        <div class="CTable-table--head">
                            <template v-if="visibleFilters.estado">
                                <select class="CTable-input" v-model="filters.estado" @change="filterData">
                                    <option value="">Todos</option>
                                    <option value="En trámite">En trámite</option>
                                    <option value="Aprobado">Aprobado</option>
                                    <option value="Pagado">Pagado</option>
                                    <option value="Rechazado">Rechazado</option>
                                </select>
                                <button class="CTable-filter-btn" @click="closeFilter('estado')" title="Cerrar filtro"
                                    style="margin-left: 4px;">&#10006;</button>
                            </template>
                            <template v-else>
                                Estado
                                <button class="CTable-filter-btn" @click="toggleFilterInput('estado')"
                                    title="Filtrar">&#128269;</button>
                            </template>
                        </div>
                    </th>
                    <th class="CTable-table--th">
                        <div class="CTable-table--head">
                            <template v-if="visibleFilters.fecha">
                                <input type="date" v-model="filters.fecha" @input="filterData" />
                                <button class="CTable-filter-btn" @click="closeFilter('fecha')" title="Cerrar filtro"
                                    style="margin-left: 4px;">&#10006;</button>
                            </template>
                            <template v-else>
                                Fecha
                                <button class="CTable-filter-btn" @click="toggleFilterInput('fecha')"
                                    title="Filtrar">&#128269;</button>
                            </template>
                        </div>
                    </th>
                    <th class="CTable-table--th CTable-table--observations">Observaciones</th>
                    <th class="CTable-table--th">Acciones</th>
                </tr>
            </thead>
            <tbody class="CTable-table--tbody">
                <tr v-for="(request, index) in paginatedRequests" :key="request.id || index">
                    <td class="CTable-table--td">{{ request.numeroSolicitud }}</td>
                    <td class="CTable-table--td">{{ request.nombre_completo }}</td>
                    <td class="CTable-table--td">{{ request.ipName }}</td>
                    <td class="CTable-table--td">{{ request.codigoSocio }}</td>
                    <td class="CTable-table--td">{{ request.cedulaUsuario }}</td>
                    <td class="CTable-table--td">{{ request.descripcionTipoSolicitud }}</td>
                    <td class="CTable-table--td">
                        <div class="CTable-status" :class="{
                            'CTable-status--paid': request.descripcionEstadoSolicitud === 'Pagado',
                            'CTable-status--rejected': request.descripcionEstadoSolicitud === 'Rechazado',
                            'CTable-status--approved': request.descripcionEstadoSolicitud === 'Aprobado',
                            'CTable-status--inprocess': request.descripcionEstadoSolicitud === 'En trámite'
                        }">{{ request.descripcionEstadoSolicitud }}</div>
                    </td>
                    <td class="CTable-table--td">{{ request.fechaFinalSolicitud }}</td>
                    <td class="CTable-table--observations CTable-table--td">{{ request.observacionSolicitud }}</td>
                    <td class="CTable-table--td">
                        <div class="CTable-table--td-center">
                            <CButton :imgSrc="icon_update2" :buttonClass="'SmallButton'" :imgClass="'SmallButton-img'"
                                @click="navigateTo('update-request', request.idSolicitud)" />
                        </div>
                    </td>
                </tr>
            </tbody>
        </table>
		<div class="CTable-scroll-hint">← Desliza para ver más →</div>
    </section>
    <!-- Paginación -->
    <div class="CTable-pagination">
        <button @click="prevPage" :disabled="currentPage === 1" class="CTable-pagination--arrow">Anterior</button>
        <span class="CTable-pagination--num">{{ currentPage }}</span>
        <button @click="nextPage" :disabled="currentPage === totalPages"
            class="CTable-pagination--arrow">Siguiente</button>
    </div>
</template>
<script src="./RequestTable.script.js"></script>