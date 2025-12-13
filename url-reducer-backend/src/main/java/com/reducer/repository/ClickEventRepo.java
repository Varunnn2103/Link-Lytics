package com.reducer.repository;

import com.reducer.model.UrlMapping;
import com.reducer.model.UserClicks;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface ClickEventRepo extends JpaRepository<UserClicks, Long> {
        List<UserClicks> findByUrlMappingAndClickDateBetween(UrlMapping mapping, LocalDateTime startDate, LocalDateTime endDate);
        List<UserClicks> findByUrlMappingInAndClickDateBetween(List<UrlMapping>  mapping, LocalDateTime startDate, LocalDateTime endDate);

}
