<template>
    <section class="CTable">
        <table class="CTable-table">
            <thead class="CTable-table--thead">
                <tr>
                    <th class="CTable-table--th">
                        <div class="CTable-table--head">
                            <template v-if="visibleFilters.role">
                                <select class="CTable-input" v-model="filters.role" @change="filterData">
                                    <option value="">Todos</option>
                                    <option value="Administrador">Administrador</option>
                                    <option value="Financiero">Financiero</option>
                                    <option value="Gerente">Gerente</option>
                                </select>
                                <button class="CTable-filter-btn" @click="closeFilter('role')" title="Cerrar filtro"
                                    style="margin-left: 4px;">&#10006;</button>
                            </template>
                            <template v-else>
                                Rol
                                <button class="CTable-filter-btn" @click="toggleFilterInput('role')"
                                    title="Filtrar">&#128269;</button>
                            </template>
                        </div>
                    </th>
                    <th class="CTable-table--th">
                        <div class="CTable-table--head">
                            <template v-if="visibleFilters.name">
                                <input class="CTable-input" type="text" v-model="filters.name" @input="filterData"
                                    placeholder="Buscar..." style="width: 100%;" />
                                <button class="CTable-filter-btn" @click="closeFilter('name')" title="Cerrar filtro"
                                    style="margin-left: 4px;">&#10006;</button>
                            </template>
                            <template v-else>
                                Nombre
                                <button class="CTable-filter-btn" @click="toggleFilterInput('name')"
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
                                Cédula
                                <button class="CTable-filter-btn" @click="toggleFilterInput('cedula')"
                                    title="Filtrar">&#128269;</button>
                            </template>
                        </div>
                    </th>
                    <th class="CTable-table--th">
                        <div class="CTable-table--head">
                            <template v-if="visibleFilters.email">
                                <input class="CTable-input" type="text" v-model="filters.email" @input="filterData"
                                    placeholder="Buscar..." style="width: 100%;" />
                                <button class="CTable-filter-btn" @click="closeFilter('email')" title="Cerrar filtro"
                                    style="margin-left: 4px;">&#10006;</button>
                            </template>
                            <template v-else>
                                Correo
                                <button class="CTable-filter-btn" @click="toggleFilterInput('email')"
                                    title="Filtrar">&#128269;</button>
                            </template>
                        </div>
                    </th>
                    <th class="CTable-table--th">Actualizar</th>
                </tr>
            </thead>
            <tbody class="CTable-table--tbody">
                <tr v-for="item in paginatedData" :key="item.idUsuario">
                    <td class="CTable-table--td">{{ item.nombreRol }}</td>
                    <td class="CTable-table--td">{{ item.nombre_completo }}</td>
                    <td class="CTable-table--td">{{ item.cedulaUsuario }}</td>
                    <td class="CTable-table--td">{{ item.correoUsuario }}</td>
                    <td class="CTable-table--td">
                        <div class="CTable-table--td-center">
                            <CButton :imgSrc="icon_update2" :buttonClass="'SmallButton'" :imgClass="'SmallButton-img'"
                                @click="navigateTo('update', item.idUsuario)" />
                        </div>
                    </td>
                </tr>
            </tbody>
        </table>
        <div class="CTable-scroll-hint">← Desliza para ver más →</div>
    </section>
    <!-- Paginación -->
    <div class="CTable-pagination">
        <button :disabled="currentPage === 1" @click="changePage(currentPage - 1)"
            class="CTable-pagination--arrow">Anterior</button>
        <span class="CTable-pagination--num">{{ currentPage }}</span>
        <button :disabled="currentPage === totalPages" @click="changePage(currentPage + 1)"
            class="CTable-pagination--arrow">Siguiente</button>
    </div>
</template>

<script src="./AdminTable.script.js"></script>