package com.iwe3.hzl.dao;

import org.apache.ibatis.annotations.Select;
import org.springframework.stereotype.Repository;

@Repository
public interface GetPic2Dao {
    @Select("select * from pic2 ")
    String getPic2();
}