package com.iwe3.hzl.dao;

import org.apache.ibatis.annotations.Select;
import org.springframework.stereotype.Repository;

@Repository
public interface GetPic3Dao {
    @Select("select pic1 from pic3 where pid=#{pid}")  // 明确选择pic1字段
    public String getPic3(int pid);
}