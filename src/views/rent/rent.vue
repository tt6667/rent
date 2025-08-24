<template>
  <div>
    <!-- 搜索栏 -->
     <el-card id="search">
      <el-row>
        <el-col :span = "22">
          <!-- <el-input v-model="input" placeholder="请输入内容"></el-input>
          <el-input v-model="input" placeholder="请输入内容"></el-input> -->
          <div class="block">
            <span class="demonstration">选择查询日期</span>
            <el-date-picker
              v-model="searchModel.time"
              type="monthrange"
              range-separator="至"
              start-placeholder="开始月份"
              end-placeholder="结束月份">
            </el-date-picker>
            <el-button @click="getRRecordList" type="primary" round icon="el-icon-search" >查询</el-button>
          </div>
          
        </el-col>

        <el-col :span="2" align="right">
          <el-button type="primary" round icon="el-icon-plus" circle></el-button>
        </el-col>
      </el-row>
      
     </el-card>
     
     <!-- 结果别表 -->
    <el-card>
      <el-table :data="rentList" style="width: 100%">
      <el-table-column prop="recordId" label="ID" width="50"></el-table-column>
      <el-table-column prop="address" label="地址" width="120"></el-table-column>
      <el-table-column prop="uname" label="房客" width="100"></el-table-column>
      <el-table-column prop="startTime" label="开始时间" width="100" :formatter="formatDate"></el-table-column>
      <el-table-column prop="endTime" label="结束时间" width="100" :formatter="formatDate"></el-table-column>
      <el-table-column prop="houseFee" label="房租" width="80"></el-table-column>
      <el-table-column label="水费" width="100">
        <template slot-scope="scope">
          {{ (scope.row.waterNum * scope.row.waterPer).toFixed(2) }}
        </template>
      </el-table-column>
      <el-table-column label="电费" width="100">
        <template slot-scope="scope">
          {{ (scope.row.eleNum * scope.row.elePer).toFixed(2) }}
        </template>
      </el-table-column>
      <el-table-column prop="cleanFee" label="清洁费" width="70"></el-table-column>
      <el-table-column prop="internetFee" label="网费" width="70"></el-table-column>
      <el-table-column prop="totalFee" label="总费用" width="100"></el-table-column>
      <!-- <el-table-column prop="remarks" label="备注" width="230"></el-table-column> -->
    <!-- <el-table-column type="index" label="#" width="80">
      </el-table-column>
      <el-table-column prop="address" label="地址" width="180">
      </el-table-column>
      <el-table-column prop="u_name" label="租户名字" width="120">
      </el-table-column>
      <el-table-column prop="start_time" label="开始时间" width="150">
      </el-table-column>
      <el-table-column prop="end_time" label="结束时间" width="150">
      </el-table-column>
      <el-table-column prop="total_fee" label="总费用" width="120">
      </el-table-column>
      <el-table-column prop="remark" label="备注" width="230">
      </el-table-column> -->
      <el-table-column label="操作" width="220">
        <template slot-scope="scope">
          <el-button type="primary" size="mini" @click="handleEdit(scope.row)">编辑</el-button>
          <el-button type="danger" size="mini" @click="handleDelete(scope.row)">删除</el-button>
          <el-button type="success" size="mini" @click="handlePrint(scope.row)">打印</el-button>
        </template>
      </el-table-column>
    </el-table>
    </el-card>

    <!-- 分页 -->
    <el-pagination
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      :current-page="searchModel.pageNo"
      :page-sizes="[5, 10, 20, 50]"
      :page-size="searchModel.pageSize"
      layout="total, sizes, prev, pager, next, jumper"
      :total="total">
    </el-pagination>

  </div>
</template>

<script>
import useApi from '@/api/rent_recordManage'
export default {
  data(){
    return {
      total: 0,
      searchModel:{
        pageNo: 1,
        pageSize: 10
      },
      rentList: []
    }
  },
  methods:{
    handleEdit(row) {
      // 编辑逻辑，比如弹出编辑对话框
      console.log('编辑', row);
    },
    handleDelete(row) {
      // 删除逻辑，比如弹出确认框
      console.log('删除', row);
    },
    handlePrint(row) {
      // 打印逻辑，比如调用 window.print() 或自定义打印
      console.log('打印', row);
    },
    handleSizeChange(){
      
    },
    handleCurrentChange(){

    },
    // handleSearch() {
    //   // 组装参数，格式化日期
    //   let params = {
    //     ...this.searchModel,
    //     startDate: this.searchModel.time && this.searchModel.time[0] ? this.searchModel.time[0].substring(0, 10) : undefined,
    //     endDate: this.searchModel.time && this.searchModel.time[1] ? this.searchModel.time[1].substring(0, 10) : undefined
    //   }
    //   this.getRRecordList(params)
    // },
    // getRRecordList(params) {
    //   useApi.getRRecordList(params).then(response => {
    //     this.rentList = response.data.rows;
    //     this.total = response.data.total;
    //   });
    // },
    getRRecordList(){
      useApi.getRRecordList(this.searchModel).then(response => {
        this.rentList = response.data.rows;
        this.total = response.data.total;
      }); //then是调完之后的回调方法
    },
    formatDate(row, column, cellValue) {
    if (!cellValue) return '';
    // 只取前10位
    return cellValue.substring(0, 10);
    }
  },
  created(){
    this.getRRecordList();
  }
}
</script>

<style>
/* #search .el-input{
  width: 200px;
  margin-right: 10px; 
} */
#search .el-date-picker{
  width: 200px;
  margin-right: 10px; 
}
.block {
  display: flex;
  align-items: center;
}
.block > *:not(:last-child) {
  margin-right: 24px;
}
</style>